import { Outlet, Link } from 'react-router-dom';
import {
  useOrganization,
  OrganizationSwitcher,
  SignedOut,
  SignedIn,
  UserButton,
} from '@clerk/clerk-react';

function Layout() {
  const { organization } = useOrganization();
  return (
    <div className={'layout'}>
      <div className={'nav'}>
        <div className={'nav-container'}>
          <Link to={'/'} className={'nav-logo'}>
            TaskBoard
          </Link>
          <div className={'nav-links'}>
            <Link to={'/pricing'} className={'nav-link'}>
              Pricing
            </Link>

            <SignedOut>
              <Link to={'/sign-in'} className={'nav-link'}>
                Sign In
              </Link>
              <Link to={'/sign-up'} className={'btn btn-primary'}>
                Sign Up
              </Link>
            </SignedOut>
            <SignedIn>
              <OrganizationSwitcher
                hidePersonal
                afterCreateOrganizationUrl={'/dashboard'}
                afterSelectOrganizationUrl={'/dashboard'}
                createOrganizationMode={'modal'}
                appearance={{
                  elements: {
                    userPreviewMainIdentifierText__personalWorkspace: { color: 'white' },
                    organizationSwitcherMainIdentifier__organizationSwitcherTrigger: {
                      color: 'white',
                    },
                  },
                }}
              />
              {organization && (
                <Link to={'/dashboard'} className={'nav-link'}>
                  Dashboard
                </Link>
              )}
              <UserButton />
            </SignedIn>
          </div>
        </div>
      </div>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
export default Layout;
