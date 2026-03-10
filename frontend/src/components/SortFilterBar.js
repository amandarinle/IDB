import React from "react";
import { Row, Col, Form } from "react-bootstrap";

function SortFilterBar({
  sort,
  setSort,
  order,
  setOrder,
  filter,
  setFilter,
  filterLabel = "Search"
}) {
  return (
    <Row className="mb-4">
      <Col md={4} className="mb-2">
        <Form.Control
          type="text"
          placeholder={filterLabel}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </Col>
      <Col md={4} className="mb-2">
        <Form.Select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="name">Name</option>
          <option value="city">City</option>
          <option value="year_founded">Year Founded</option>
        </Form.Select>
      </Col>
      <Col md={4} className="mb-2">
        <Form.Select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </Form.Select>
      </Col>
    </Row>
  );
}

export default SortFilterBar;