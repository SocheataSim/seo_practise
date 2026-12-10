interface Post {
  id: string
  sign: string
}

// Render on each request instead of at build time,
// so the build doesn't need the API to be running
export const dynamic = "force-dynamic"

export default async function Page() {
  let posts: Post[] = []

  try {
    const data = await fetch('http://localhost:3000/events', { cache: "no-store" })
    if (data.ok) {
      posts = await data.json()
    }
  } catch {
    // API not reachable: show an empty list instead of crashing
  }

  return (
    <main>
      <h1>Blog Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.sign}</li>
        ))}
      </ul>
    </main>
  )
}