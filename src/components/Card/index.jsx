import PropTypes from "prop-types";
import styled from "styled-components";
import colors from "../../utils/style/color";
import DefaultPicture from '../../assets/profile.png'
import {useTheme} from  '../../utils/hooks'


const CardLabel = styled.span`
  color: #5843e4;
  font-size: 22px;
  font-weight: normal;
  padding-left: 15px;
  color: ${({ theme }) => (theme === "dark" ? "white" : "black")};
`
const CardImage = styled.img`
  height: 150px;
  width: 150px;
  align-self: center;
  border-radius: 50%;
`

const CardTitle = styled.span`
  color: ${({ theme }) => (theme === "dark" ? "white" : "black")};
  font-size: 22px;
  font-weight: normal;
  align-self: center;
`

const CardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  padding: 15px;

  background-color: ${({ theme }) =>
    theme === "dark" ? "backgroundDark" : colors.backgroundLight};

  color: ${({ theme }) => (theme === "dark" ? "white" : "black")};

  border-radius: 30px;
  width: 300px;
  height: 300px;
  transition: 200ms;

  &:hover {
    cursor: pointer;
    box-shadow: ${({ theme }) =>
      theme === "dark"
        ? "2px 2px 10px  #e2e3e9"
        : "2px 2px 10px black"};
  }
`;


function Card({ label, title, picture}) {
  const {theme} = useTheme() 
  return (
    <CardWrapper theme={theme}>
      <CardLabel theme={theme}>{label}</CardLabel>
      <CardImage src={picture} alt="freelance" />
      <CardTitle theme={theme}>{title}</CardTitle>
    </CardWrapper>
  );
}

Card.propTypes = {
  label: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  picture: PropTypes.string.isRequired,
};

Card.defaultProps = {
  label: "No Label",
  title: "No Title",
  picture: DefaultPicture
};
export default Card;
