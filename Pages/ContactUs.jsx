import './ContactUs.css';
export default function ContactUs() {
  return (
    <div className="container" style={{ paddingBottom: "80px" }}>
       <div>
      <h1>Contact Us</h1>
      <p id='talke'>If you have any questions, feel free to reach out!</p>
      <form>
        <div>
          <label>Name:</label>
          <input type="text" />
        </div>
        <div>
          <label>Email:</label>
          <input type="email" />
        </div>
        <div>
          <label>Message:</label>
          <textarea></textarea>
        </div>
        <button type="submit">Send</button>
      </form>
    </div>
    </div>
  );
}
