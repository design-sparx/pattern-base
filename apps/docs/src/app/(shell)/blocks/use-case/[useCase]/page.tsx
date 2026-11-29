import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlocksIndex } from "@/components/browse/blocks-index";
import { getUseCaseById, getVisibleUseCases } from "@/data/blocks";

interface UseCasePageParams {
  params: Promise<{ useCase: string }>;
}

export function generateStaticParams() {
  return getVisibleUseCases().map((u) => ({ useCase: u.id }));
}

export async function generateMetadata({
  params,
}: UseCasePageParams): Promise<Metadata> {
  const { useCase: id } = await params;
  const useCase = getUseCaseById(id);
  if (!useCase) return {};
  return {
    title: `${useCase.name} blocks`,
    description: useCase.description,
  };
}

export default async function UseCaseBlocksPage({
  params,
}: Readonly<UseCasePageParams>) {
  const { useCase: id } = await params;
  const visible = getVisibleUseCases().find((u) => u.id === id);
  if (!visible) notFound();

  return <BlocksIndex initialUseCase={visible.id} />;
}
