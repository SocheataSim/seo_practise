
export default async function ProductByIdPage({
  params,
  searchParams
}:{
  params: Promise<{id: number | string}>,
  searchParams: Promise<{category:string }>
}) {
  const {id} = await params;
  const {category} = await searchParams;

  return (
    <h1>Welcom To Original Dynamic Route Product By ID : {id}
      Product Category Name = {category}
    </h1>
  )
}
