import { Link } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { logout } from '../lib/api';

const Navbar = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: signOut } = useMutation({
    mutationFn: logout,
    onSettled: () => {
      queryClient.clear();
      navigate('/login', { replace: true });
    },
  });

  return (
    <header className="fixed top-0 left-0 w-full ">
      <div className="flex p-4 justify-between items-center gap-4 max-w-5xl mx-auto">
        <Link to="/" className="font-bold">
          MyApp
        </Link>
        <nav className="flex items-center gap-5">
          <ul className="flex items-center gap-5 *:hover:text-primary *:cursor-pointer">
            <li onClick={() => navigate('/')}>Profile</li>
            <li onClick={() => navigate('/settings')}>Settings</li>
          </ul>
          <button className="bg-red-500/10 text-red-300 px-3 py-1.5 rounded-md" onClick={signOut}>
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
