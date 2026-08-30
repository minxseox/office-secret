import { Link } from 'react-router-dom'

function NavigationBar() {
  return (
    <nav>
      <Link to="/">홈</Link>
      <Link to="/explore">탐색</Link>
      <Link to="/lounge">시크릿 라운지</Link>
    </nav>
  )
}

export default NavigationBar