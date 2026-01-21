import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { createFamily, joinFamily } from '@/app/actions/family'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default async function OnboardingPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect('/login')

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Join or Create a Family</CardTitle>
                    <CardDescription>To start journaling, you need to belong to a family space.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        <div className="space-y-4 border-b pb-6">
                            <h3 className="font-semibold">Create a new Family</h3>
                            <form action={createFamily} className="flex gap-2">
                                <div className="flex-1">
                                    <Label htmlFor="name" className="sr-only">Family Name</Label>
                                    <Input id="name" name="name" placeholder="e.g. The Smiths" required />
                                </div>
                                <Button type="submit">Create</Button>
                            </form>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-semibold">Join with Code</h3>
                            <form action={joinFamily} className="flex gap-2">
                                <div className="flex-1">
                                    <Label htmlFor="inviteCode" className="sr-only">Invite Code</Label>
                                    <Input id="inviteCode" name="inviteCode" placeholder="ABC-123" required />
                                </div>
                                <Button type="submit" variant="secondary">Join</Button>
                            </form>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
