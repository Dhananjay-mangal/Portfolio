const Icons = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center">
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css"
      />
      <link rel="stylesheet" href="/icons.css" />

      <hr className="b-0 w-64 h-1 mx-auto bg-gray-100 border-0 rounded dark:bg-gray-700" />
      <div className="icons w-full">
        <ul>
          <li className="item">
            <a
              href="https://github.com/Dhananjay-mangal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <i className="fab fa-github icon"></i>
            </a>
          </li>
          <li className="item">
            <a
              href="https://www.instagram.com/dhananjay_018_/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="fab fa-instagram icon"></i>
            </a>
          </li>
          <li className="item">
            <a
              href="https://www.linkedin.com/in/dhananjay-mangal-857a75325/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fab fa-linkedin icon"></i>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Icons;
