"use client";

import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh", // Full viewport height
        backgroundColor: "#000000", // Optional background color
        padding: "2rem",
      }}
    >
      <SignUp 
        path="/sign-up" 
        routing="path" 
        signInUrl="/sign-in" 
      />
    </div>
  );
}
