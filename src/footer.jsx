export default function Footer() {
  return (
    <div className="d-flex bg-dark col-12 " style={{ marginTop:'200px'}}>
      <div className="container d-flex">
        <div className="d-flex flex-column container gap-3 mt-5">
          <h1 id="firstH" className="col-4">
            audiophile
          </h1>
          <div id="Experience2" className="mt-5 mb-5">
            <p>
              Audiophile is an all in one stop to fulfill your audio needs.
              We're a small team of music lovers and sound specialists who are
              devoted to helping you get the most out of personal audio. Come
              and visit our demo facility - we’re open 7 days a week.
            </p>
          </div>
          <div>
            <p className="text-white  mt-5">Copyright 2021. All Rights Reserved </p>
          </div>
        </div>
        <div className="d-flex flex-column mt-5 col-2">
          <nav className="col-4 d-flex gap-4 align-items-center  justify-content-center">
            <a href="#">Home</a>
            <a href="#">HEADPHONES</a>
            <a href="#">SPEAKERS</a>
            <a href="#">EARPHONES</a>
          </nav>
          <div className="d-flex gap-3  justify-content-end" style={{marginTop:'100px'}}>
            <img src="src\assets\Path.png" alt="" />
            <img src="src\assets\Path (1).png" alt="" />
            <img src="src\assets\Shape.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}
