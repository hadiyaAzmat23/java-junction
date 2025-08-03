import '../Styling/LoginScreen.css';
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../components/UserContext';
function LoginScreen() {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext); 

  function submit() {
    if (
      userName.trim().toLowerCase() === 'manager' &&
      password.trim().toLowerCase() === 'manager'
    ) {
      navigate('/manager-dashboard');
    } else {
      localStorage.setItem('loggedInUser', userName);
      setUser(userName); 
      navigate('/');
    }
  }

  function closeModal() {
    setOpenModal(false);
  }

  return (
    <div className="container">
      <div className="inner-container">
        <div className="left">
          <h2 className="heading">Login</h2>
          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder="Username"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="button" onClick={submit}>Login</button>
          </form>
        </div>

        <div className="right">
          <img src="/login.jpg" alt="Login Visual" />
        </div>
      </div>

      {openModal && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="close-btn" onClick={closeModal}>✖</button>
            <h3>Welcome, {userName || "Guest"}!</h3>
            <p>You have successfully logged in.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default LoginScreen;
