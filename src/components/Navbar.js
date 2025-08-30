import React from "react";
import { Navbar as BSNavbar, Container, Form } from "react-bootstrap";

function Navbar({ search, setSearch, onKeyPress }) {
  return (
    <BSNavbar bg="dark" variant="dark" expand="lg" className="py-3 shadow-sm">
      <Container>
        <BSNavbar.Brand href="#">🎬 Movie/TV App</BSNavbar.Brand>
        <Form className="d-flex w-50">
          <Form.Control
            type="search"
            placeholder="Search movies or TV shows..."
            className="me-2"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyUp={onKeyPress}
          />
        </Form>
      </Container>
    </BSNavbar>
  );
}

export default Navbar;
