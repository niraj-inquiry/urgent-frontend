import React from "react";
import "./style/unauthorised.css";

const Unathorised = () => {
  return (
    <div
      style={{
        backgroundColor: "black",
        color: "white",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div class="w3-display-middle" style={{ textAlign: "center" }}>
        <h1 class="w3-jumbo w3-animate-top w3-center" style={{ color: "#fff" }}>
          <code>Access Denied</code>
        </h1>
        <hr
          class="w3-border-white w3-animate-left"
          // style="margin:auto;width:50%"
          style={{ margin: "auto", width: "50%" }}
        />
        <h3 class="w3-center w3-animate-right" style={{ color: "#fff" }}>
          You dont have permission to view this site.
        </h3>
        <h3 class="w3-center w3-animate-zoom">🚫🚫🚫🚫</h3>
        <h6 class="w3-center w3-animate-zoom" style={{ color: "#fff" }}>
          error code:403 forbidden
        </h6>
      </div>
    </div>
  );
};

export default Unathorised;
