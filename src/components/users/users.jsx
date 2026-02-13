const Users = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return <p>No registered users</p>;

  return (
    <div
      style={{
         width: "96vw",               // full viewport width
      minHeight: "90vh", 
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        padding: "20px",
      }}
    >
      <div
        style={{
          border: "1px solid #000",
          padding: "16px",
          borderRadius: "8px",
        }}
      >
        <h4>{user.name}</h4>
        <p>{user.email}</p>
      </div>
    </div>
  );
};

export default Users;
