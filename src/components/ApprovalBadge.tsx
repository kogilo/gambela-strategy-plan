// src/components/ApprovalBadge.tsx
type ApprovalStatus = "PENDING" | "APPROVED" | "REJECTED";

export default function ApprovalBadge({
  status,
}: {
  status: ApprovalStatus;
}) {
  const styles = {
    PENDING: "bg-amber-100 text-amber-800 border border-amber-200",
    APPROVED: "bg-green-100 text-green-800 border border-green-200",
    REJECTED: "bg-red-100 text-red-800 border border-red-200",
  };

  return (
    <span
      className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}