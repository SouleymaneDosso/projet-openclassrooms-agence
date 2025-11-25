import {Link} from 'react-router-dom'
import styled, {keyframes}  from 'styled-components'

const rotate = keyframes`from{
transform: rotate(0deg);
}
 to{
 transform: rotate(360deg);
 }` 

 export const Loader = styled.div`
  width: 50px;
  height: 50px;
  border: 5px solid #f3f3f3;
  border-top: 5px solid #3498db;
  border-radius: 50%;
  animation: ${rotate} 2s linear infinite;
  margin: 20px auto;
`

export const StyledLink = styled(Link)`
  color: white;
    text-decoration: none;
    font-size: 17px;
    background-color: #5843E4;
    padding: 12px;
    border-radius: 12px;
    margin: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    &:hover {
        background-color: #4736b3;
    }
    &:active {
        background-color: #362a8c;
    }
`