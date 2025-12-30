import errorImg from "./assets/404icon 1 (1).jpg"

function Error404() {
  return (
    <div className="page">
      <div className="card">
        <img src={errorImg} alt="404 error" />

       
        <h1 className="title"></h1>

        <p className="message">
          We apologize! The content you requested might have been deleted
          or the link is outdated.
        </p>

        <button className="home-btn">Home page</button>
      </div>
    </div>
  );
}

export default Error404;
