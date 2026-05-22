import "./sidebar.css"

export default function Sidebar(){
    return (
        <div className="sidebar-container">
              <div className="side-bar-image">
                  <img src="/side.png" alt="" />
              </div>
              <div className="dark-mode-profile">
                  <button className="dark-btn">
                       <img src="/dark.png" alt="" />
                  </button>

                  <hr />
                  <div className="proifile">
                      <img src="/profile.png" alt="" />
                  </div>
              </div>
        </div>
    )
}