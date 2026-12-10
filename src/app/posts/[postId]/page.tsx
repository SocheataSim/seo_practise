import PostCardByIdComponent from "@/components/posts/swr/PostCardByIdComponent";

// export const instant = false;

export default async function PostByIdPage({
  params
}:{
  params: Promise<{postId: number | string}>
}) {
  const {postId} = await params; // caught from param

  return (
      <PostCardByIdComponent postId={postId}/>
  )
}


