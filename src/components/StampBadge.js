export default function StampBadge({ status }) {
  const map = {
    approved: { cls: "stamp-approved", text: "Approved" },
    pending: { cls: "stamp-pending", text: "Pending review" },
    rejected: { cls: "stamp-rejected", text: "Rejected" },
  };
  const { cls, text } = map[status] || map.pending;
  return <span className={`stamp ${cls}`}>{text}</span>;
}
