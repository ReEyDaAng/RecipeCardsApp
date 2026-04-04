import { useState } from "react";
import { Button, Card, Input, Badge } from "../components/ui";
import SectionTitle from "../components/SectionTitle";
import "../styles/UiKit.css";

function UiKit() {
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="container">
      <SectionTitle
        title="UI Kit"
        subtitle="Design system components library"
      />

      <section className="uikit-section">
        <h3 className="uikit-heading">Button</h3>
        <p className="uikit-desc">
          Variants: primary, secondary, danger. Sizes: sm, default, lg.
        </p>

        <div className="uikit-row">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
        </div>

        <div className="uikit-row">
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary">Default</Button>
          <Button variant="primary" size="lg">Large</Button>
        </div>

        <div className="uikit-row">
          <Button variant="primary" disabled>Disabled</Button>
          <Button variant="secondary" disabled>Disabled</Button>
          <Button variant="danger" disabled>Disabled</Button>
        </div>
      </section>

      <section className="uikit-section">
        <h3 className="uikit-heading">Badge</h3>
        <p className="uikit-desc">
          Variants: default, primary, success, warning, danger.
        </p>

        <div className="uikit-row">
          <Badge variant="default">Default</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
        </div>

        <div className="uikit-row">
          <Badge variant="success">Easy</Badge>
          <Badge variant="warning">Medium</Badge>
          <Badge variant="danger">Hard</Badge>
          <Badge variant="primary">Breakfast</Badge>
        </div>
      </section>

      <section className="uikit-section">
        <h3 className="uikit-heading">Input</h3>
        <p className="uikit-desc">
          Props: label, placeholder, disabled, and all native input attributes.
        </p>

        <div className="uikit-inputs">
          <Input
            id="demo-input"
            label="Recipe name"
            placeholder="Enter recipe name..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />

          <Input
            id="demo-disabled"
            label="Disabled input"
            placeholder="Cannot type here"
            disabled
          />
        </div>
      </section>

      <section className="uikit-section">
        <h3 className="uikit-heading">Card</h3>
        <p className="uikit-desc">
          Compound component with Header, Title, Body, Footer sub-components. Supports hoverable prop.
        </p>

        <div className="uikit-cards">
          <Card>
            <Card.Header>
              <Card.Title>Basic Card</Card.Title>
            </Card.Header>
            <Card.Body>
              <p>A simple card with header, body, and footer sections.</p>
            </Card.Body>
            <Card.Footer>
              <Button variant="secondary" size="sm">Cancel</Button>
              <Button variant="primary" size="sm">Save</Button>
            </Card.Footer>
          </Card>

          <Card hoverable>
            <Card.Header>
              <Card.Title>Hoverable Card</Card.Title>
            </Card.Header>
            <Card.Body>
              <p>This card has a hover shadow effect. Try hovering over it.</p>
              <div style={{ marginTop: "12px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <Badge variant="success">Easy</Badge>
                <Badge variant="primary">Dinner</Badge>
              </div>
            </Card.Body>
            <Card.Footer>
              <Button variant="primary" size="sm">View Details</Button>
              <Button variant="danger" size="sm">Delete</Button>
            </Card.Footer>
          </Card>
        </div>
      </section>
    </div>
  );
}

export default UiKit;
