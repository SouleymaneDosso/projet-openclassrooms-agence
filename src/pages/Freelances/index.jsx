import Card from '../../components/Card'
import styled from 'styled-components'
import {Loader} from '../../utils/style/Atoms.jsx'
import { useFetch, useTheme } from '../../utils/hooks'


const CardsContainer = styled.div`
  display: grid;
  gap: 24px;
  grid-template-rows: 350px 350px;
  grid-template-columns: repeat(2, 1fr);
  align-items: center;
  justify-items: center;
  color: ${({ theme }) => (theme === 'light' ? '#000000' : '#ffffff')};
`

const PageTitle = styled.h1`
  font-size: 30px;
  text-align: center;
  padding-bottom: 30px;
  color: ${({ theme }) => (theme === 'light' ? '#000000' : '#ffffff')};
`

const PageSubtitle = styled.h2`
  font-size: 20px;
  color: ${({ theme }) => (theme === 'light' ? '#000000' : '#ffffff')};
  font-weight: 300;
  text-align: center;
  padding-bottom: 30px;
`
function Freelances() {
const {theme} = useTheme()
const { isLoading, data, error} = useFetch(`http://localhost:8000/freelances`)

const freelancersList = data?.freelancersList

if(error){
  return <span>Oups il y a eu un problème</span>
}

  return (
    <div>
      <PageTitle theme={theme}>Trouvez votre prestataire</PageTitle>
      <PageSubtitle theme={theme}>
        Chez Shiny nous réunissons les meilleurs profils pour vous.
      </PageSubtitle>
      {isLoading ? (
        <Loader theme={theme} />
      ): (
      <CardsContainer >
        {freelancersList.map((profile, index) => (
          <Card theme={theme}
            key={`${profile.name}-${index}`}
            label={profile.job}
            title={profile.name}
            picture = {profile.picture}
          />
        ))}
      </CardsContainer>
      )}
    </div>
  )
}
export default Freelances