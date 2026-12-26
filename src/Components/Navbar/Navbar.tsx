import { useContext } from "react";
import { Tabs, Dropdown, Button, Label } from "@heroui/react";
import logo from "../../assets/cm91dGUucG5n.png";
import { House,  Settings, UserRound } from "lucide-react";
import { Link,  } from "react-router-dom";
import { UserDataContext } from "../../context/UserDataContext";
import UseLogout from "../../hooks/UseLogout";

export default function Navbar() {
  
  const { UserData } = useContext(UserDataContext);
  const logOut = UseLogout();
  



 

  return (
    <>
      <nav className=" bg-white">
        <div className="container p-2">
          <div className="flex flex-col gap-2 md:flex-row md:justify-between md:items-center">
            <div className="nav-logo flex gap-2 items-center">
              <img src={logo} className="w-12.5 rounded" alt="logo" />
              <span className="font-bold">Route Posts</span>
            </div>

            <div className="nav-links">
              <Tabs className="w-full">
                <Tabs.ListContainer className=" bg-gray-100 p-1">
                  <Tabs.List aria-label="Options">
                    <Tabs.Tab id="feed" >
                      <Link to={'/feed'}className="flex gap-2 items-center"> 
                       <House size={24} strokeWidth={1.5} />
                      <span>Feed</span>
                      </Link>
                    <Tabs.Indicator />
                    </Tabs.Tab>

                    <Tabs.Tab id="profile" >
                      <Link to={'/user/Profile'}className="flex gap-2 items-center">
                      <UserRound strokeWidth={1.5} />
                      <span>Profile</span></Link>
                      <Tabs.Indicator />
                    </Tabs.Tab>
                  </Tabs.List>
                </Tabs.ListContainer>
              </Tabs>
            </div>
            <div className="nav-setting">
              <Dropdown>
                <Button aria-label="Menu" variant="secondary">
                  <img src={UserData?.photo} className="w-7" alt={UserData?.name}/>
                  {UserData?.name}
                </Button>
                <Dropdown.Popover>
                  <Dropdown.Menu
                    onAction={(key) => console.log(`Selected: ${key}`)}
                  >
                    <Dropdown.Item id="Profile" textValue="Profile">
                      <UserRound strokeWidth={1.5} />
                      <Label>Profile</Label>
                    </Dropdown.Item>
                    <Dropdown.Item id="Settings" textValue="Settings">
                      <Settings strokeWidth={1} />
                      <Label>Settings</Label>
                    </Dropdown.Item>
                    <Dropdown.Item onClick={logOut}
                      id="Logout"
                      textValue="Logout"
                      variant="danger"
                    >
                      <Label>Logout</Label>
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
