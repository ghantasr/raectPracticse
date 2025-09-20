import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/Home.css';
import {List} from './List';

const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 90,
};


function Home() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <div className="p-5">
      <>
      <h1>About</h1>
      <p>Hello there.<br />How do you do?</p>
    </>
      <Button variant="primary" onClick={handleShow}>
        Launch Modal
      </Button>

      <Modal
        show={show}
        onHide={handleClose}
        centered
        backdrop="static"
        animation={true}
      >
        <Modal.Header closeButton>
          <Modal.Title>Test Modal</Modal.Title>
        </Modal.Header>

        <Modal.Body onClick={(e) => e.stopPropagation()}>
          Clicking inside this <code>Modal.Body</code> should NOT close the modal.
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      <Gallery />
  <List />

    </div>
  );
}
function Profile() {
  return (
    <>
      <h1>{user.name}</h1>
      <img
        className="avatar"
        src={user.imageUrl}
        alt={'Photo of ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize
        }}
      />
    </>
  );
}

function Gallery() {
  return (
    <section>
      <h1>Amazing scientists</h1>
      <Profile  />
      <Profile />
      <Profile />
    </section>
  );
}

function Login() {
  return (
    <>
      <h1>Please Log In</h1>
      <button onClick={()=>{        alert('We are not ready yet we will be soon there')
}
      }>Log in</button>
    </>
  );
}
function App() {
  var isLoggedIn = true;

  return isLoggedIn ? <Home /> : <Login />;

}
export default App;