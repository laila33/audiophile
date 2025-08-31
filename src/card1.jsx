export default function Card1() {
  return (
    <div
      className="d-flex justify-content-center align-items-center col-12 gap-5"
      style={{ marginTop: "100px" }}
    >
      <div className=" cards col-3  position-relative d-flex flex-column align-items-center  justify-content-center">
        <img
          className="position-absolute "
          style={{ width: "125px", height: "126px", marginTop: "-180px",  }}
          src="src\assets\image-removebg-preview(41).png"
          alt=""
        />
        <div className="d-flex flex-column align-items-center justify-content-center" 
        style={{ marginTop: '100px'}}
        >
          <h4 id="HEADPHONES">HEADPHONES</h4>
          <div className="d-flex gap-2 align-items-center justify-content-center mb-5">
            <span id="shop">Shop</span>
            <img id="icon1" src="src\assets\Path 2.png" alt="" />
          </div>
        </div>
      </div>
      <div className=" cards col-3 position-relative d-flex flex-column align-items-center  justify-content-center">
        <img
          className="position-absolute "
          style={{ width: "125px", height: "126px", marginTop: "-180px",  }}
          src="src\assets\image-removebg-preview(38).png"
          alt=""
        />
        <div className="d-flex flex-column align-items-center justify-content-center" 
        style={{ marginTop: '100px'}}
        >
          <h4 id="HEADPHONES">SPEAKERS</h4>
          <div className="d-flex gap-2 align-items-center justify-content-center mb-5">
            <span id="shop">Shop</span>
            <img id="icon1" src="src\assets\Path 2.png" alt="" />
          </div>
        </div>
      </div>
      <div className=" cards col-3 position-relative d-flex flex-column align-items-center  justify-content-center">
        <img
          className="position-absolute "
          style={{ width: "125px", height: "126px", marginTop: "-180px",  }}
          src="src\assets\image-removebg-preview(42).png"
          alt=""
        />
        <div className="d-flex flex-column align-items-center justify-content-center" 
        style={{ marginTop: '100px'}}
        >
          <h4 id="HEADPHONES">EARPHONES</h4>
          <div className="d-flex gap-2 align-items-center justify-content-center mb-5">
            <span id="shop">Shop</span>
            <img id="icon1" src="src\assets\Path 2.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}
