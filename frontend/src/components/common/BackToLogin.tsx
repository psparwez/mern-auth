import { Link } from 'react-router-dom';

interface BackToLoginProps {
  label?: string;
  className?: string;
}

const BackToLogin = ({ label = 'Back to login', className }: BackToLoginProps) => {
  return (
    <Link to="/login" className={`ghost_btn flex items-center justify-center gap-2 mt-2 ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        height="22px"
        viewBox="0 -960 960 960"
        width="22px"
        className="fill-orange-200"
      >
        <path d="M360-240 120-480l240-240 56 56-144 144h568v80H272l144 144-56 56Z" />
      </svg>
      {label}
    </Link>
  );
};

export default BackToLogin;
