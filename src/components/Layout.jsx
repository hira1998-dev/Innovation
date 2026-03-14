import Header from "./Header";
import "./Layout.css";

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <div className="layout">
        <div className="container">{children}</div>
      </div>
    </>
  );
}
