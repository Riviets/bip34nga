import { Link } from "react-router";

const FooterInfo = () => {
  return (
    <div>
      <h3 className="text-lg font-semibold text-white mb-4">Information</h3>
      <ul className="space-y-2">
        <li>
          <Link
            to="/about"
            className="hover:text-green-400 transition-colors duration-300"
          >
            About Us
          </Link>
        </li>
        <li>
          <Link
            to="/faq"
            className="hover:text-green-400 transition-colors duration-300"
          >
            FAQ
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default FooterInfo;
