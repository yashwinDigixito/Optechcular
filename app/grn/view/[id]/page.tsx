import GRNDetailsPage from "@/component/grn/GRNDetail";



export default async function ViewPage({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {

  return (
    <GRNDetailsPage
      params={params}
    />
  );
}