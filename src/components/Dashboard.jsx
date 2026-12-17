export default function Dashboard() {
  return (
    <section>
        <span className="eyebrown d-flex align-items-center">WORKSPACE</span>
        <h1>My Tasks</h1>
        <p className="max700px">Review your priorities, see what’s still pending, and track your progress.</p>

        <div className="dashboard-container">
            <div className="item">
                <p>3</p>
                <div className="d-flex align-items-center">
                    <svg aria-hidden="true" className="default" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <path
                            d="M4 7.72h0M8.14 7.72h11.93M4 12h0M8.14 12h11.93M4 16.28h0M8.14 16.28h11.93" strokeWidth="1.25" strokeLinecap="round"
                        />
                    </svg>
                    <span>Total tasks</span>
                </div>
            </div>
            <div className="item">
                <p>1</p>
                <div className="d-flex align-items-center">
                    <svg  aria-hidden="true" className="pending" viewBox="0 0 24 24" fill="none">
                        <path d="M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 8.12V12l3.2 3.2" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Pending</span>
                </div>
            </div>
            <div className="item">
                <p>2</p>
                <div className="d-flex align-items-center">
                    <svg aria-hidden="true" className="completed" viewBox="0 0 24 24" fill="none">
                        <path d="M21 11a9 9 0 1 1-5.5-7.3M7.8 12.4l2.8 2.8L20.6 5"
                            strokeWidth="1.25"
                            strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Completed</span>
                </div>
            </div>
            <div className="progress-bar">
                <p>Overall progress: 
                    <span className="progress-text"> 67%</span>
                </p>
                <div className="progress">
                    <div className="progress-fill"></div>
                </div>
            </div>
        </div>
        
    </section>
  );
}