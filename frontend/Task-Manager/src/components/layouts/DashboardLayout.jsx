import React from "react";

const DashboardLayout = ({ children }) => {
  return (
    <div className="dashboard-layout">
      <header>
        <h1>Dashboard</h1>
      </header>
      <main>{children}</main>
    </div>
  );
}