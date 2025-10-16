import { HomePageClient } from "@/components/home-page-client"

export default async function HomePage() {
  // const supabase = await createClient()
  // const {
  //   data: { user },
  // } = await supabase.auth.getUser()

  // // Redirect to login if not authenticated
  // if (!user) {
  //   redirect("/auth/login")
  // }

  return <HomePageClient />
}
