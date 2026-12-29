import { useContext, useEffect, useRef, useState } from 'react';
import {
  Avatar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Flex,
  HStack,
  Icon,
  IconButton,
  Image,
  Text,
  VStack,
  useDisclosure,
  useOutsideClick,
} from '@chakra-ui/react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LuBell,
  LuCalendarCheck,
  LuChevronDown,
  LuLayoutDashboard,
  LuLogOut,
  LuMenu,
  LuUser,
} from 'react-icons/lu';
import logo from '../../assets/logo.png';
import userAvatar from '../../assets/user_avatar.png';
import { AuthContext } from '../../context/AuthContext';
import { HospitalContext } from '../../context/HospitalContext';

const NavDropdown = ({
  trigger,
  children,
  align = 'left',
  openOnHover = false,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const location = useLocation();

  useOutsideClick({
    ref: containerRef,
    handler: () => setOpen(false),
  });

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <Box
      ref={containerRef}
      position="relative"
      onMouseEnter={openOnHover ? () => setOpen(true) : undefined}
      onMouseLeave={openOnHover ? () => setOpen(false) : undefined}
    >
      <Box
        as="button"
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
        display="inline-flex"
        alignItems="center"
        bg="transparent"
        border="none"
        p="0"
        cursor="pointer"
      >
        {trigger(open)}
      </Box>

      {open && (
        <Box
          role="menu"
          position="absolute"
          top="100%"
          left={align === 'left' ? '0' : 'auto'}
          right={align === 'right' ? '0' : 'auto'}
          pt="6px"
          zIndex="1200"
          minW="230px"
        >
          <Box
            data-lenis-prevent
            bg="#FFFFFF"
            border="1px solid #E2E8F0"
            borderRadius="10px"
            boxShadow="0 12px 28px rgba(16, 43, 80, 0.12)"
            py="6px"
            maxH="min(460px, calc(100vh - 130px))"
            overflowY="auto"
            overscrollBehavior="contain"
            sx={{
              '&::-webkit-scrollbar': { width: '6px' },
              '&::-webkit-scrollbar-thumb': { background: '#CBD5E1', borderRadius: '9999px' },
            }}
          >
            {children(() => setOpen(false))}
          </Box>
        </Box>
      )}
    </Box>
  );
};

const DropdownItem = ({ label, icon, color = '#172B3D', fontWeight = '500', onClick }) => (
  <Box
    as="button"
    type="button"
    role="menuitem"
    w="100%"
    textAlign="left"
    px="14px"
    py="9px"
    fontSize="13.5px"
    fontWeight={fontWeight}
    color={color}
    display="flex"
    alignItems="center"
    gap="9px"
    transition="background 0.15s ease"
    _hover={{ bg: '#F5F8FC', color: color === '#DC2626' ? '#DC2626' : '#174B87' }}
    onClick={onClick}
  >
    {icon && <Icon as={icon} w="15px" h="15px" flexShrink={0} />}
    <Text as="span">{label}</Text>
  </Box>
);

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isAuthenticated, user, profilePic, handleLogoutUser } = useContext(AuthContext);
  const { settings, departments } = useContext(HospitalContext);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const navLinkStyle = (active) => ({
    px: '10px',
    py: '8px',
    fontSize: '14px',
    fontWeight: active ? '700' : '600',
    color: active ? '#174B87' : '#172B3D',
    borderBottom: active ? '2px solid #079BA5' : '2px solid transparent',
    transition: 'all 0.15s ease',
    _hover: { color: '#174B87' },
    whiteSpace: 'nowrap',
  });

  const handleNav = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <Box
      as="nav"
      aria-label="Main navigation"
      bg="#FFFFFF"
      borderBottom="1px solid #E2E8F0"
    >
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <Flex h="74px" align="center" justify="space-between" gap="16px">
          {/* Logo & Branding */}
          <HStack
            as={RouterLink}
            to="/"
            spacing="10px"
            _hover={{ textDecoration: 'none' }}
            flexShrink={0}
          >
            <Image src={logo} alt={settings?.hospitalName || 'ZeeCare Medical Center'} h="40px" objectFit="contain" />
            <Box>
              <Text fontSize="19px" fontWeight="800" color="#174B87" lineHeight="1.1" letterSpacing="-0.4px">
                {settings?.shortName || 'ZeeCare'}
              </Text>
              <Text fontSize="10px" fontWeight="700" color="#079BA5" letterSpacing="1px" textTransform="uppercase">
                Medical Center
              </Text>
            </Box>
          </HStack>

          {/* Desktop Navigation */}
          <HStack spacing="4px" display={{ base: 'none', xl: 'flex' }} align="center">
            <Box as={RouterLink} to="/" {...navLinkStyle(isActive('/'))}>
              Home
            </Box>
            <Box as={RouterLink} to="/about" {...navLinkStyle(isActive('/about'))}>
              About Us
            </Box>

            <NavDropdown
              openOnHover
              trigger={(menuOpen) => (
                <HStack spacing="4px" {...navLinkStyle(isActive('/services'))}>
                  <Text>Services</Text>
                  <Icon
                    as={LuChevronDown}
                    w="14px"
                    h="14px"
                    transform={menuOpen ? 'rotate(180deg)' : 'rotate(0deg)'}
                    transition="transform 0.15s ease"
                  />
                </HStack>
              )}
            >
              {(closeMenu) => (
                <>
                  <DropdownItem
                    label="All Medical Services"
                    color="#174B87"
                    fontWeight="700"
                    onClick={() => {
                      closeMenu();
                      navigate('/services');
                    }}
                  />
                  <Divider borderColor="#E2E8F0" my="4px" />
                  <DropdownItem
                    label="Cardiology & Heart Care"
                    onClick={() => {
                      closeMenu();
                      navigate('/services/cardiology-heart-care');
                    }}
                  />
                  <DropdownItem
                    label="Neurology & Brain Health"
                    onClick={() => {
                      closeMenu();
                      navigate('/services/neurology-brain-health');
                    }}
                  />
                  <DropdownItem
                    label="Orthopedics & Joint Care"
                    onClick={() => {
                      closeMenu();
                      navigate('/services/orthopedics-joint-care');
                    }}
                  />
                  <DropdownItem
                    label="Pediatrics & Child Care"
                    onClick={() => {
                      closeMenu();
                      navigate('/services/pediatrics-child-care');
                    }}
                  />
                  <DropdownItem
                    label="Diagnostic Laboratory"
                    onClick={() => {
                      closeMenu();
                      navigate('/services/diagnostic-laboratory');
                    }}
                  />
                </>
              )}
            </NavDropdown>

            <Box as={RouterLink} to="/doctors" {...navLinkStyle(isActive('/doctors'))}>
              Doctors
            </Box>

            <NavDropdown
              openOnHover
              trigger={(menuOpen) => (
                <HStack spacing="4px" {...navLinkStyle(isActive('/departments'))}>
                  <Text>Departments</Text>
                  <Icon
                    as={LuChevronDown}
                    w="14px"
                    h="14px"
                    transform={menuOpen ? 'rotate(180deg)' : 'rotate(0deg)'}
                    transition="transform 0.15s ease"
                  />
                </HStack>
              )}
            >
              {(closeMenu) => (
                <>
                  <DropdownItem
                    label="All Departments"
                    color="#174B87"
                    fontWeight="700"
                    onClick={() => {
                      closeMenu();
                      navigate('/departments');
                    }}
                  />
                  <Divider borderColor="#E2E8F0" my="4px" />
                  {departments.map((dept) => (
                    <DropdownItem
                      key={dept._id || dept.slug}
                      label={dept.name}
                      onClick={() => {
                        closeMenu();
                        navigate(`/departments/${encodeURIComponent(dept.slug)}`);
                      }}
                    />
                  ))}
                </>
              )}
            </NavDropdown>

            <Box as={RouterLink} to="/packages" {...navLinkStyle(isActive('/packages'))}>
              Health Packages
            </Box>
            <Box as={RouterLink} to="/blog" {...navLinkStyle(isActive('/blog'))}>
              Blog
            </Box>
            <Box as={RouterLink} to="/contact" {...navLinkStyle(isActive('/contact'))}>
              Contact
            </Box>
          </HStack>

          {/* Desktop Actions */}
          <HStack spacing="10px" display={{ base: 'none', lg: 'flex' }} flexShrink={0}>
            <Button
              variant="secondaryTeal"
              size="sm"
              h="40px"
              px="16px"
              leftIcon={<LuCalendarCheck />}
              onClick={() => navigate('/appointment')}
            >
              Book Appointment
            </Button>

            {isAuthenticated ? (
              <NavDropdown
                align="right"
                trigger={(menuOpen) => (
                  <Flex
                    align="center"
                    gap="8px"
                    h="40px"
                    px="10px"
                    bg="#FFFFFF"
                    border="1px solid #E2E8F0"
                    borderRadius="8px"
                    _hover={{ bg: '#F5F8FC', borderColor: '#CBD5E1' }}
                  >
                    <Avatar
                      size="xs"
                      src={profilePic || user?.avtar?.url || userAvatar}
                      name={`${user?.firstname || ''} ${user?.lastname || ''}`}
                    />
                    <Text fontSize="13px" fontWeight="600" color="#172B3D" maxW="110px" isTruncated>
                      {user?.firstname || 'Account'}
                    </Text>
                    <Icon
                      as={LuChevronDown}
                      w="14px"
                      h="14px"
                      color="#64748B"
                      transform={menuOpen ? 'rotate(180deg)' : 'rotate(0deg)'}
                      transition="transform 0.15s ease"
                    />
                  </Flex>
                )}
              >
                {(closeMenu) => (
                  <>
                    <DropdownItem
                      label="Patient Dashboard"
                      icon={LuLayoutDashboard}
                      onClick={() => {
                        closeMenu();
                        navigate('/dashboard');
                      }}
                    />
                    <DropdownItem
                      label="My Appointments"
                      icon={LuCalendarCheck}
                      onClick={() => {
                        closeMenu();
                        navigate('/dashboard/appointments');
                      }}
                    />
                    <DropdownItem
                      label="Notifications"
                      icon={LuBell}
                      onClick={() => {
                        closeMenu();
                        navigate('/dashboard/notifications');
                      }}
                    />
                    <DropdownItem
                      label="My Profile"
                      icon={LuUser}
                      onClick={() => {
                        closeMenu();
                        navigate('/dashboard/profile');
                      }}
                    />
                    <Divider borderColor="#E2E8F0" my="4px" />
                    <DropdownItem
                      label="Logout"
                      icon={LuLogOut}
                      color="#DC2626"
                      onClick={() => {
                        closeMenu();
                        handleLogoutUser();
                        navigate('/');
                      }}
                    />
                  </>
                )}
              </NavDropdown>
            ) : (
              <HStack spacing="8px">
                <Button variant="outlineBlue" size="sm" h="40px" px="14px" onClick={() => navigate('/login')}>
                  Login
                </Button>
                <Button variant="primaryBlue" size="sm" h="40px" px="14px" onClick={() => navigate('/register')}>
                  Register
                </Button>
              </HStack>
            )}
          </HStack>

          {/* Mobile Menu Trigger */}
          <HStack spacing="8px" display={{ base: 'flex', xl: 'none' }}>
            <Button
              display={{ base: 'none', sm: 'inline-flex', lg: 'none' }}
              variant="secondaryTeal"
              size="sm"
              onClick={() => navigate('/appointment')}
            >
              Book Now
            </Button>
            <IconButton
              aria-label="Open navigation menu"
              icon={<LuMenu size={22} />}
              variant="glass"
              size="md"
              onClick={onOpen}
            />
          </HStack>
        </Flex>
      </Container>

      {/* Mobile Drawer */}
      <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="xs">
        <DrawerOverlay bg="rgba(16, 43, 80, 0.45)" />
        <DrawerContent>
          <DrawerCloseButton mt="8px" />
          <DrawerBody data-lenis-prevent p="24px 20px" display="flex" flexDirection="column" justifyContent="space-between">
            <VStack align="stretch" spacing="4px" mt="16px">
              <HStack spacing="10px" mb="16px">
                <Image src={logo} alt="ZeeCare" h="34px" />
                <Text fontSize="18px" fontWeight="800" color="#174B87">
                  {settings?.shortName || 'ZeeCare'}
                </Text>
              </HStack>

              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'Doctors', path: '/doctors' },
                { label: 'Departments', path: '/departments' },
                { label: 'Health Packages', path: '/packages' },
                { label: 'Blog', path: '/blog' },
                { label: 'FAQ', path: '/faq' },
                { label: 'Contact', path: '/contact' },
              ].map((item) => (
                <Box
                  key={item.path}
                  px="12px"
                  py="10px"
                  borderRadius="8px"
                  fontSize="15px"
                  fontWeight={isActive(item.path) ? '700' : '600'}
                  bg={isActive(item.path) ? '#EEF4FB' : 'transparent'}
                  color={isActive(item.path) ? '#174B87' : '#172B3D'}
                  cursor="pointer"
                  onClick={() => handleNav(item.path)}
                >
                  {item.label}
                </Box>
              ))}

              <Divider my="12px" />

              <Button
                variant="secondaryTeal"
                w="100%"
                leftIcon={<LuCalendarCheck />}
                onClick={() => handleNav('/appointment')}
              >
                Book Appointment
              </Button>
            </VStack>

            <VStack align="stretch" spacing="10px" pt="20px">
              {isAuthenticated ? (
                <>
                  <Button variant="primaryBlue" w="100%" onClick={() => handleNav('/dashboard')}>
                    Patient Dashboard
                  </Button>
                  <Button
                    variant="outline"
                    colorScheme="red"
                    w="100%"
                    onClick={() => {
                      handleLogoutUser();
                      onClose();
                      navigate('/');
                    }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="primaryBlue" w="100%" onClick={() => handleNav('/login')}>
                    Login
                  </Button>
                  <Button variant="outlineBlue" w="100%" onClick={() => handleNav('/register')}>
                    Create Account
                  </Button>
                </>
              )}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
};

export default Navbar;
