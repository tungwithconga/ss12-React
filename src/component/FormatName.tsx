export default function FormatName() {
  const user = {
    firstName: "Nguyễn Văn",
    lastName: "Nam",
  };

  function formatName(user: { firstName: string; lastName: string }) {
    return `${user.firstName} ${user.lastName}`;
  }

  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", width: "400px" }}>
      <p>
        <strong>Họ và tên:</strong> {formatName(user)}
      </p>
    </div>
  );
}
