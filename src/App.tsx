import './App.css'

function App() {
  return (
    <div className="overview-container">
      <div className="main-section">
        <div className="logo-container">
          <svg width="144" height="144" viewBox="0 0 300 280" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#filter0_d_2_11)">
              <path d="M78 126C78 86.2355 110.236 54 150 54C189.765 54 222 86.2355 222 126C222 165.765 189.765 198 150 198C110.236 198 78 165.765 78 126Z" fill="white"/>
            </g>
            <path d="M182.422 127.497C182.124 127.497 181.83 127.435 181.558 127.315L163.43 119.222C162.671 118.882 162.182 118.129 162.182 117.299C162.182 116.469 162.671 115.716 163.43 115.376L181.558 107.311C182.623 106.84 183.87 107.315 184.348 108.375C184.82 109.438 184.342 110.682 183.278 111.157L169.467 117.302L183.281 123.469C184.191 123.874 184.694 124.858 184.486 125.83C184.279 126.802 183.419 127.497 182.422 127.497Z" fill="#67BECE"/>
            <path d="M157.716 156.857C137.787 156.857 120.364 143.445 115.355 124.238C115.061 123.114 115.737 121.964 116.865 121.671C117.993 121.378 119.146 122.053 119.44 123.177C123.985 140.54 139.717 152.653 157.716 152.646C158.883 152.646 159.828 153.589 159.828 154.752C159.828 155.914 158.883 156.857 157.716 156.857Z" fill="#3F54A3"/>
            <path d="M150.441 139.374C149.275 139.374 148.329 138.432 148.329 137.269V97.2482C148.329 96.0854 149.275 95.1428 150.441 95.1428C151.607 95.1428 152.553 96.0854 152.553 97.2482V137.269C152.553 138.432 151.607 139.374 150.441 139.374Z" fill="#67BECE"/>
            <defs>
              <filter id="filter0_d_2_11" x="0" y="-20" width="300" height="300" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dy="4"/>
                <feGaussianBlur stdDeviation="39"/>
                <feComposite in2="hardAlpha" operator="out"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2_11"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2_11" result="shape"/>
              </filter>
            </defs>
          </svg>
        </div>

        <div className="main-content">
          <h1 className="page-title">Manage landing page</h1>
          <p className="page-description">
            This is a Figma design file for a Frontend Mentor challenge. Figma is a  design tool professional teams use to collaborate on projects. Need help  using Figma? <strong className="underlined-text">Read our Figma for developers article</strong>
          </p>
        </div>

        <div className="device-mockup">
          <div className="laptop-top">
            <div className="laptop-lid"></div>
            <div className="laptop-screen">
              <div className="screen-wrap">
                <img 
                  className="screen-image" 
                  src="https://api.builder.io/api/v1/image/assets/TEMP/27612a6244fda109273ebbf83d4fd94dbdc41552?width=1460" 
                  alt="Manage landing page preview" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="info-cards">
        <div className="info-card">
          <div className="card-header">
            <svg className="card-icon" width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M44.0837 18.5173C45.8425 21.5037 46.7355 24.9207 46.6627 28.3858C46.59 31.8509 45.5543 35.2273 43.6717 38.1373C41.789 41.0472 39.1337 43.3758 36.0029 44.8624C32.872 46.349 29.3893 46.9349 25.9443 46.5547M11.9163 37.4827C10.1575 34.4963 9.26451 31.0793 9.33728 27.6142C9.41004 24.1491 10.4457 20.7727 12.3283 17.8627C14.211 14.9528 16.8663 12.6242 19.9972 11.1376C23.128 9.65102 26.6108 9.06506 30.0557 9.44533" stroke="#6ABECD" strokeWidth="4.66667" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M37.8998 18.1002C39.7223 19.9226 42.6771 19.9226 44.4995 18.1002C46.322 16.2777 46.322 13.3229 44.4995 11.5005C42.6771 9.67805 39.7223 9.67805 37.8998 11.5005C36.0774 13.3229 36.0774 16.2777 37.8998 18.1002Z" fill="#6ABECD" stroke="#6ABECD" strokeWidth="4.66667" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M11.5005 44.4995C13.323 46.3219 16.2777 46.3219 18.1002 44.4995C19.9226 42.6771 19.9226 39.7223 18.1002 37.8998C16.2777 36.0774 13.323 36.0774 11.5005 37.8998C9.67808 39.7223 9.67808 42.6771 11.5005 44.4995Z" fill="#6ABECD" stroke="#6ABECD" strokeWidth="4.66667" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M24.7002 31.2998C26.5226 33.1223 29.4774 33.1223 31.2998 31.2998C33.1223 29.4774 33.1223 26.5226 31.2998 24.7002C29.4774 22.8777 26.5226 22.8777 24.7002 24.7002C22.8777 26.5226 22.8777 29.4774 24.7002 31.2998Z" fill="#6ABECD" stroke="#6ABECD" strokeWidth="4.66667" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="card-content">
              <div className="card-title-row">
                <h2 className="card-title">Design System</h2>
                <svg className="arrow-icon" width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.33331 14.6667V17.3333H21.3333L14 24.6667L15.8933 26.56L26.4533 16L15.8933 5.44L14 7.33334L21.3333 14.6667H5.33331Z" fill="#1C2022"/>
                </svg>
              </div>
              <p className="card-description">
                The design system contains all the information for reusable components and styles. It shows colors, typography styles, and components, including various component states if they're interactive.
              </p>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="info-card">
          <div className="card-header">
            <svg className="card-icon" width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M21 28H15.708C15.1943 28.8897 14.4015 29.585 13.4524 29.9781C12.5033 30.3712 11.451 30.4402 10.4587 30.1743C9.46643 29.9084 8.58961 29.3226 7.96423 28.5076C7.33885 27.6925 6.99988 26.694 6.99988 25.6667C6.99988 24.6394 7.33885 23.6408 7.96423 22.8258C8.58961 22.0108 9.46643 21.4249 10.4587 21.159C11.451 20.8931 12.5033 20.9621 13.4524 21.3552C14.4015 21.7484 15.1943 22.4437 15.708 23.3333H21V11.6667C21 10.429 21.4917 9.242 22.3668 8.36683C23.242 7.49167 24.429 7 25.6667 7H44.3333C45.571 7 46.758 7.49167 47.6332 8.36683C48.5083 9.242 49 10.429 49 11.6667V44.3333C49 45.571 48.5083 46.758 47.6332 47.6332C46.758 48.5083 45.571 49 44.3333 49H25.6667C24.429 49 23.242 48.5083 22.3668 47.6332C21.4917 46.758 21 45.571 21 44.3333V28ZM25.6667 28V44.3333H44.3333V11.6667H25.6667V23.3333H30.9587C31.4723 22.4437 32.2652 21.7484 33.2143 21.3552C34.1634 20.9621 35.2156 20.8931 36.2079 21.159C37.2002 21.4249 38.0771 22.0108 38.7024 22.8258C39.3278 23.6408 39.6668 24.6394 39.6668 25.6667C39.6668 26.694 39.3278 27.6925 38.7024 28.5076C38.0771 29.3226 37.2002 29.9084 36.2079 30.1743C35.2156 30.4402 34.1634 30.3712 33.2143 29.9781C32.2652 29.585 31.4723 28.8897 30.9587 28H25.6667Z" fill="#CF6390"/>
            </svg>
            <div className="card-content">
              <div className="card-title-row">
                <h2 className="card-title">Prototype</h2>
                <svg className="arrow-icon" width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.33331 14.6667V17.3333H21.3333L14 24.6667L15.8933 26.56L26.4533 16L15.8933 5.44L14 7.33334L21.3333 14.6667H5.33331Z" fill="#1C2022"/>
                </svg>
              </div>
              <p className="card-description">
                The prototype illustrates project navigation and user journeys, linking design elements to show screen flow and interactions. Prototypes are often used in professional teams to improve understanding.
              </p>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="info-card">
          <div className="card-header">
            <svg className="card-icon" width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_2_58)">
                <path fillRule="evenodd" clipRule="evenodd" d="M7 11.6667C7 10.429 7.49167 9.242 8.36683 8.36683C9.242 7.49167 10.429 7 11.6667 7H25.6667V25.6667H7V11.6667ZM25.6667 30.3333H7V44.3333C7 45.571 7.49167 46.758 8.36683 47.6332C9.242 48.5083 10.429 49 11.6667 49H25.6667V30.3333ZM30.3333 49H44.3333C45.571 49 46.758 48.5083 47.6332 47.6332C48.5083 46.758 49 45.571 49 44.3333V37.3333H30.3333V49ZM30.3333 32.6667H49V23.3333H30.3333V32.6667ZM30.3333 18.6667H49V11.6667C49 10.429 48.5083 9.242 47.6332 8.36683C46.758 7.49167 45.571 7 44.3333 7H30.3333V18.6667Z" fill="#F48925"/>
              </g>
              <defs>
                <clipPath id="clip0_2_58">
                  <rect width="56" height="56" fill="white"/>
                </clipPath>
              </defs>
            </svg>
            <div className="card-content">
              <div className="card-title-row">
                <h2 className="card-title">Designs</h2>
                <svg className="arrow-icon" width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.33331 14.6667V17.3333H21.3333L14 24.6667L15.8933 26.56L26.4533 16L15.8933 5.44L14 7.33334L21.3333 14.6667H5.33331Z" fill="#1C2022"/>
                </svg>
              </div>
              <p className="card-description">
                The high-fidelity designs help you build responsive, accessible projects. Aim for precision rather than pixel-perfect replicas. For guidance, see Josh Comeau's "<span className="underlined-text">Chasing the Pixel-Perfect Dream</span>."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
