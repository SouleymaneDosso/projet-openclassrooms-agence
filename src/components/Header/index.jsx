import { Link } from "react-router-dom";
import styled from "styled-components";
import DarkLogo from '../../assets/dark-logo.png'



const HomeLogo = styled.img`
  height: 70px;
`
const NavContainer = styled.nav`
  padding: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`
const StyledLink = styled(Link)`
  padding: 10px 15px;
  color: #8186a0;
  text-decoration: none;
  font-size: 18px;
  text-align: center;
  ${(props) =>
    props.$isFullLink &&
    `color: white; 
    border-radius: 30px; 
    background-color: #5843E4`}
`

function Header(){
    return(
          <NavContainer>
              <Link to="/">
              <HomeLogo src={DarkLogo} />
              </Link>
              <div>
              <StyledLink to="/" $isFullLink>Accueil</StyledLink>
              <StyledLink to="/freelances" $isFullLink>Profil</StyledLink>
              <StyledLink to ="/survey/1" $isFullLink>Faire le test</StyledLink>

              </div>
          </NavContainer>
    )
}
export default Header;