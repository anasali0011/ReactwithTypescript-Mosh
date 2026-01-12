interface AlertProps {
  onClose: () => void;
}

const Alert = ({ onClose }: AlertProps) => {
  return (
    <div className="alert alert-warning alert-dismissible fade show" role="alert">
      <strong>Hey Anas!</strong> You should check in on some of those fields below.
      <button
        type="button"
        className="btn-close"
        onClick={onClose}
        aria-label="Close"
      ></button>
    </div>
  );
};

export default Alert;
