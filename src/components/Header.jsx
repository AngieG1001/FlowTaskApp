import logo from '../assets/icons/logo.svg';

export default function Header() {
    return (
        <header className="d-flex align-items-center justify-content-between">
            <img className="logo" src={logo} alt="FlowTask Logo" />
            <button className="primary d-flex align-items-center"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M10.43,13.58H5.73q-0.65,0-1.11-0.46T4.15,12t0.46-1.11q0.46-0.46 1.11-0.46h4.7V5.72q0-0.65 0.46-1.11T12,4.15t1.11,0.46t0.46,1.11v4.7h4.7q0.65,0 1.11,0.46T19.85,12t-0.46,1.11t-1.11,0.46h-4.7v4.7q0,0.65-0.46,1.11T12,19.85t-1.11-0.46q-0.46-0.46-0.46-1.11v-4.7Z"/></svg>New Task</button>
        </header>
    )
}