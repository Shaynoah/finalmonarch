import { Link } from 'react-router-dom'
import logo from '../../assets/logo-sharp.png'

export default function Logo() {
  return (
    <Link to="/" className="site-logo" aria-label="The Monarch Insurance, home">
      <img src={logo} alt="" width="582" height="600" />
    </Link>
  )
}
