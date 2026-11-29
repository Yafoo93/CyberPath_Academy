import { redirect } from "next/navigation";

export default async function LegacyNetworkingAttempt({ params }: { params: Promise<{ attemptId: string }> }) {
  const { attemptId } = await params;
  redirect(`/courses/networking-foundations/exams/networking-foundations-chapter/attempts/${attemptId}`);
}
