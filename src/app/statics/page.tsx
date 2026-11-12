
interface Post {
  id: string
  sign: string
}

export const revalidate = 20 
// rebuild web page in every 1s
export default async function Page() {
  const data = await fetch('http://localhost:8001/events')
  const posts: Post[] = await data.json()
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