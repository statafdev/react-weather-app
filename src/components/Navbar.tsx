import Logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav>
      <img src={Logo} alt="weather logo" style={{ width: "100px" }} />
    </nav>
  );
}
