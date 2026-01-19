import {Form, Card} from 'react-bootstrap';

function Login() {
  return (
  <Card style={{ width: '25rem' }}>
   <Card.Title>Sign In</Card.Title>
    <Form style={{ width: '25rem', align:'center' }}>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="Enter email" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" />
      </Form.Group>
    </Form>
  </Card>
  );
}

export default Login;