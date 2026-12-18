import Logo from '../assets/9.svg';

interface LoadingScreenProps {
    fadeOut?: boolean;
    fullScreen?: boolean;
}

const LoadingScreen = ({fadeOut = false, fullScreen = true}: LoadingScreenProps) => {
    return (
        <div className={`loading-screen${fadeOut ? ' fade-out' : ''}${!fullScreen ? ' local' : ''}`}>
            <img src={Logo} alt="Loading" className="loading-logo"/>
        </div>
    );
};

export default LoadingScreen;
