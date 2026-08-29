import {Component} from 'react'

import {v4} from 'uuid'

import './App.css'

const colors = [
  '#7683cb',
  '#f59e0b',
  '#10b981',
  '#f97316',
  '#14b8a6',
  '#b91c1c',
  '#0ea5e9',
]

const AddPassword = props => {
  const {passItem, deleteItem, checked} = props
  const {website, name, password, id} = passItem
  const randomColor = colors[Math.floor(Math.random() * colors.length)]
  const onClickDelete = () => {
    deleteItem(id)
  }
  return (
    <li className="passwords">
      <p style={{backgroundColor: randomColor}} className="profile-cont">
        {website[0].toUpperCase()}
      </p>
      <div>
        <p>{website}</p>
        <p>{name}</p>
        {checked ? (
          <p>{password}</p>
        ) : (
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
            alt="stars"
            className="stars"
          />
        )}
      </div>
      <button className="deleteBtn" onClick={onClickDelete}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
          data-testid="delete"
          className="delete-img"
        />
      </button>
    </li>
  )
}
class PasswordManager extends Component {
  state = {
    name: '',
    website: '',
    password: '',
    count: 0,
    passList: [],
    checked: false,
    searchInput: '',
  }

  changeWebsite = event => {
    this.setState({website: event.target.value})
  }

  changeName = event => {
    this.setState({name: event.target.value})
  }

  changePassword = event => {
    this.setState({password: event.target.value})
  }

  clickAddBtn = event => {
    event.preventDefault()
    const {website, name, password} = this.state
    const newPassword = {
      id: v4(),
      website,
      name,
      password,
    }
    this.setState(prev => ({
      name: '',
      website: '',
      password: '',
      passList: [...prev.passList, newPassword],
      count: prev.count + 1,
    }))
  }

  searchPassword = event => {
    this.setState({searchInput: event.target.value})
  }

  deleteItem = id => {
    const {passList} = this.state
    const newList = passList.filter(eachPass => eachPass.id !== id)
    this.setState(prev => ({passList: newList, count: prev.count - 1}))
  }

  changeCheckBox = () => {
    this.setState(prev => ({checked: !prev.checked}))
  }

  render() {
    const {website, name, password, count, passList, checked, searchInput} =
      this.state
    const newPassList = passList.filter(eachPass =>
      eachPass.website.toLowerCase().includes(searchInput.toLowerCase()),
    )
    return (
      <div className="passwordApp">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          className="app-logo"
          alt="app logo"
        />
        <div className="containers cont-one">
          <div className="input-cont">
            <h1>Add New Password</h1>
            <form onSubmit={this.clickAddBtn}>
              <div className="input-element">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                  alt="website"
                  className="input-logos"
                />
                <input
                  type="text"
                  onChange={this.changeWebsite}
                  value={website}
                  placeholder="Enter Website"
                />
              </div>
              <div className="input-element">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                  alt="username"
                  className="input-logos"
                />
                <input
                  type="text"
                  onChange={this.changeName}
                  value={name}
                  placeholder="Enter Username"
                />
              </div>
              <div className="input-element">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                  alt="password"
                  className="input-logos"
                />
                <input
                  type="password"
                  onChange={this.changePassword}
                  value={password}
                  placeholder="Enter Password"
                />
              </div>
              <button type="submit" className="addBtn">
                Add
              </button>
            </form>
          </div>
          <img
            className="small-image first-cont-image"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
            alt="password manager"
          />
          <img
            className="large-image first-cont-image"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
            alt="password manager"
          />
        </div>
        <div className="containers">
          <div className="search-cont">
            <h1>
              Your Passwords <span className="count-cont">{count}</span>
            </h1>

            <div className="search-bar">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
                className="input-logos"
              />
              <input
                type="search"
                placeholder="Search"
                onChange={this.searchPassword}
              />
            </div>
          </div>
          <hr className="hr-rule" />
          <div className="passwordDisplayCont">
            <div className="checkbox-cont">
              <input
                type="checkbox"
                onChange={this.changeCheckBox}
                id="passChecked"
                className="checkBox"
              />
              <label htmlFor="passChecked">Show Passwords</label>
            </div>
            {newPassList.length === 0 ? (
              <div>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                  alt="no passwords"
                  className="no-pass-image"
                />
                <p className="noPassText">No Passwords</p>
              </div>
            ) : (
              <ul className="passLists">
                {newPassList.map(eachPass => (
                  <AddPassword
                    passItem={eachPass}
                    deleteItem={this.deleteItem}
                    checked={checked}
                    id={eachPass.id}
                  />
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default PasswordManager
