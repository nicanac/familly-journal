import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        redirect('/login')
    }

    // Check if user has a family
    const { data: profile } = await supabase
        .from('profiles')
        .select('current_family_id, families(name, invite_code)')
        .eq('id', user.id)
        .single()

    if (!profile?.current_family_id) {
        redirect('/onboarding')
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-4">Welcome to {profile.families?.name || 'Family'} Journal</h1>
            <p className="text-muted-foreground mb-4">
                Invite Code: <span className="font-mono bg-muted px-2 py-1 rounded">{profile.families?.invite_code}</span>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Placeholder for future phases */}
                <div className="p-6 border rounded-lg bg-card text-card-foreground shadow-sm">
                    <h3 className="font-semibold mb-2">Journal</h3>
                    <p className="text-sm text-muted-foreground">0 entries</p>
                </div>
            </div>
        </div>
    )
}
