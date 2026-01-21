'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createFamily(formData: FormData) {
  const supabase = await createClient()
  
  // Get current user
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const name = formData.get('name') as string
  const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase()

  // 1. Create Family
  const { data: family, error: familyError } = await supabase
    .from('families')
    .insert({ name, invite_code: inviteCode })
    .select()
    .single()

  if (familyError) {
    console.error('Family creation error:', familyError)
    throw new Error('Failed to create family')
  }

  // 2. Add User as Admin Member
  const { error: memberError } = await supabase
    .from('family_members')
    .insert({
      family_id: family.id,
      user_id: user.id,
      role: 'admin'
    })

  if (memberError) {
    console.error('Member creation error:', memberError)
    // Cleanup if needed, but RLS might prevent orphan families if strict
    throw new Error('Failed to join family as admin')
  }

  // 3. Update Profile with current_family_id
  const { error: profileError } = await supabase
    .from('profiles')
    .update({ current_family_id: family.id })
    .eq('id', user.id)

  if (profileError) {
    console.error('Profile update error:', profileError)
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function joinFamily(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const inviteCode = formData.get('inviteCode') as string

  // 1. Find Family
  const { data: family, error: findError } = await supabase
    .from('families')
    .select('id')
    .eq('invite_code', inviteCode)
    .single()

  if (findError || !family) {
    // Handle invalid code
    redirect('/onboarding?error=invalid_code')
  }

  // 2. Add Member
  const { error: memberError } = await supabase
    .from('family_members')
    .insert({
      family_id: family.id,
      user_id: user.id,
      role: 'member'
    })

  if (memberError) {
     // Check if already member
     if (memberError.code === '23505') { // Unique violation
        // Update current family anyway
     } else {
        throw new Error('Failed to join family')
     }
  }

  // 3. Update Profile
  await supabase
    .from('profiles')
    .update({ current_family_id: family.id })
    .eq('id', user.id)

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}
