import { useState } from "react";
import styles from "./DemoPage.module.css";

// 1. Import the components we want to test.
// Each folder has an 'index.js' file that lets us import them directly like this.
import Button from "../components/Button";
import Card from "../components/Card";
import Input from "../components/Input";
import Badge from "../components/Badge";
import Alert from "../components/Alert";
import Modal from "../components/Modal";

const DemoPage = () => {
  // --- REACT STATES ---
  // In React, we use useState to store data that can change when the user interacts with the page.
  
  // 1. State for counting button clicks
  const [clickCount, setClickCount] = useState(0);

  // 2. State to store whatever the user types into the input box
  const [inputText, setInputText] = useState("");

  // 3. State to decide if the Alert is visible (true) or hidden (false)
  const [showAlert, setShowAlert] = useState(true);

  // 4. State to decide if the Modal popup is open (true) or closed (false)
  const [showModal, setShowModal] = useState(false);

  return (
    <main className={styles.container}>
      {/* PAGE HEADER */}
      <header className={styles.header}>
        <h1>Component Library Tester</h1>
        <p>
          This is a simple page to test all our UI components. 
          Look at the code comments in <code>DemoPage.jsx</code> to see how each component is used!
        </p>
      </header>

      {/* SECTION 1: BUTTONS */}
      <section className={styles.testSection}>
        <h2>1. Button Component</h2>
        <p className={styles.description}>
          Buttons are used for clicks. They have different variants (styles) and sizes.
        </p>
        
        {/* We place buttons side-by-side using the playground class */}
        <div className={styles.playground}>
          {/* A primary button with an onClick function to increase the counter */}
          <Button variant="primary" onClick={() => setClickCount(clickCount + 1)}>
            Click Me
          </Button>

          {/* A secondary variant button */}
          <Button variant="secondary">
            Secondary Button
          </Button>

          {/* A success (green) variant button */}
          <Button variant="success">
            Success Button
          </Button>

          {/* A danger (red) variant button */}
          <Button variant="danger">
            Danger Button
          </Button>

          {/* A disabled button that cannot be clicked */}
          <Button disabled>
            Disabled Button
          </Button>
        </div>

        <p className={styles.infoText}>
          <strong>Test interaction:</strong> You clicked the primary button <strong>{clickCount}</strong> times.
        </p>
      </section>

      {/* SECTION 2: BADGES */}
      <section className={styles.testSection}>
        <h2>2. Badge Component</h2>
        <p className={styles.description}>
          Badges are small tags used to show statuses (like "Active", "Pending", etc.).
        </p>

        <div className={styles.playground}>
          {/* We pass the text we want to show and the color we want */}
          <Badge text="Active" color="green" />
          <Badge text="Pending" color="amber" />
          <Badge text="Error" color="red" />
          <Badge text="New" color="violet" />
          <Badge text="Info" color="blue" />
          <Badge text="Default" color="neutral" />
        </div>
      </section>

      {/* SECTION 3: CARDS */}
      <section className={styles.testSection}>
        <h2>3. Card Component</h2>
        <p className={styles.description}>
          Cards are boxes used to group related information together. 
          They can have a title, some main content (children), and a footer at the bottom.
        </p>

        <div className={styles.playground}>
          {/* A simple card with a footer containing a button */}
          <Card 
            title="Card Title" 
            footer={<Button size="small">Footer Action</Button>}
          >
            <p>This is the main body content of the card. You can put any text or HTML inside here!</p>
          </Card>
        </div>
      </section>

      {/* SECTION 4: INPUTS */}
      <section className={styles.testSection}>
        <h2>4. Input Component</h2>
        <p className={styles.description}>
          Inputs let users type text. We can show a label, placeholder text, and helper text underneath.
        </p>

        <div className={styles.inputArea}>
          {/* We connect the input's value to our inputText state, and update it on change */}
          <Input
            label="Type something here:"
            placeholder="Start typing..."
            value={inputText}
            onChange={(event) => setInputText(event.target.value)}
            helperText="The text below will update instantly as you type."
          />
        </div>

        <p className={styles.infoText}>
          <strong>You typed:</strong> {inputText || "(Nothing typed yet)"}
        </p>
      </section>

      {/* SECTION 5: ALERTS */}
      <section className={styles.testSection}>
        <h2>5. Alert Component</h2>
        <p className={styles.description}>
          Alerts show status messages. When the user clicks the "X" button, the alert can close.
        </p>

        <div>
          {/* If showAlert state is true, we display the alert component. Otherwise, we hide it. */}
          {showAlert ? (
            <Alert
              type="success"
              message="This is a success alert! Click the X on the right to dismiss me."
              onClose={() => setShowAlert(false)}
            />
          ) : (
            <div>
              <p className={styles.infoText}>The alert is now closed.</p>
              {/* Button to show the alert again */}
              <Button variant="secondary" onClick={() => setShowAlert(true)}>
                Reset Alert
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 6: MODALS */}
      <section className={styles.testSection}>
        <h2>6. Modal Component</h2>
        <p className={styles.description}>
          A modal is a popup window that sits on top of the screen. 
          It is hidden by default and opens when you click a button.
        </p>

        <div>
          {/* Click this button to change showModal state to true, which opens the modal */}
          <Button onClick={() => setShowModal(true)}>
            Open Modal Popup
          </Button>

          {/* The Modal component. We pass the showModal state and a function to close it */}
          <Modal
            isOpen={showModal}
            title="Test Modal Window"
            onClose={() => setShowModal(false)}
          >
            <p>This is a popup modal! You can put details, forms, or messages inside here.</p>
            <p>Click outside, press the Escape key, or click the X to close this window.</p>
            <div className={styles.playground}>
              <Button variant="primary" onClick={() => setShowModal(false)}>
                Close Modal
              </Button>
            </div>
          </Modal>
        </div>
      </section>
    </main>
  );
};

export default DemoPage;