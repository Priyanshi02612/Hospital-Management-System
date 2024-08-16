import {
  Box,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Checkbox,
  FormControl,
  FormLabel,
  Input,
  useToast,
} from '@chakra-ui/react';
import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { AuthService } from '../../services/auth.service';

const Password = () => {
  const { userId } = useContext(AuthContext);

  const toast = useToast();

  const [password, setPassword] = useState({
    old: '',
    new: '',
    confirm: '',
  });
  const [show, setShow] = useState(false);

  const [updatingPassword, setUpdatingPassword] = useState(false);

  const handleResetChanges = () => {
    setPassword({
      old: '',
      new: '',
      confirm: '',
    });
  };

  const handleSaveChanges = async () => {
    if (password.old === '' || password.new === '' || password.confirm === '') {
      return toast({
        title: 'Please fill all fields',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    }

    if (password.new !== password.confirm) {
      return toast({
        title: 'Passwords do not match',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    }

    try {
      setUpdatingPassword(true);

      const response = await AuthService.forgotPassword(userId, password);

      if (response.success === true) {
        toast({
          title: response.message,
          status: 'success',
          duration: 2000,
          isClosable: true,
        });
      }

      setPassword({
        old: '',
        new: '',
        confirm: '',
      });
    } catch (error) {
      toast({
        title: error.response.data.error,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setUpdatingPassword(false);
    }
  };

  return (
    <Card boxShadow='lg' border='1px solid' borderColor='#cccccc'>
      <CardHeader
        borderBottom='1px solid'
        borderBottomColor='#cccccc'
        fontSize='24px'
        fontWeight='700'
      >
        Password
      </CardHeader>

      <CardBody>
        <FormControl mt='12px'>
          <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
            Old password
          </FormLabel>

          <Input
            type={show ? 'text' : 'password'}
            placeholder='Enter old password'
            borderWidth='0px 0px 2px 0px'
            borderRadius='0'
            _focusVisible={{
              borderBottomColor: '#3dacbe',
            }}
            value={password.old}
            onChange={(e) =>
              setPassword({
                ...password,
                old: e.target.value,
              })
            }
          />
        </FormControl>

        <FormControl mt='12px'>
          <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
            New password
          </FormLabel>

          <Input
            type={show ? 'text' : 'password'}
            placeholder='Enter new password'
            borderWidth='0px 0px 2px 0px'
            borderRadius='0'
            _focusVisible={{
              borderBottomColor: '#3dacbe',
            }}
            value={password.new}
            onChange={(e) =>
              setPassword({
                ...password,
                new: e.target.value,
              })
            }
          />
        </FormControl>

        <FormControl mt='12px'>
          <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
            Confirm password
          </FormLabel>

          <Input
            type={show ? 'text' : 'password'}
            placeholder='Enter confirm password'
            borderWidth='0px 0px 2px 0px'
            borderRadius='0'
            _focusVisible={{
              borderBottomColor: '#3dacbe',
            }}
            value={password.confirm}
            onChange={(e) =>
              setPassword({
                ...password,
                confirm: e.target.value,
              })
            }
          />
        </FormControl>

        <Box textAlign='end' mt='12px'>
          <Checkbox onChange={(e) => setShow(e.target.checked)}>
            Show passwords
          </Checkbox>
        </Box>
      </CardBody>

      <CardFooter
        display='flex'
        gap='12px'
        justifyContent='end'
        flexDir={{ base: 'column', md: 'row' }}
      >
        <Button
          borderRadius='20px'
          border='none'
          fontWeight='bold'
          fontSize='20px'
          letterSpacing='2px'
          bg='#282828'
          color='white'
          _hover={{
            bg: 'black',
          }}
          onClick={handleResetChanges}
        >
          Reset changes
        </Button>

        <Button
          borderRadius='20px'
          border='none'
          fontWeight='bold'
          fontSize='20px'
          letterSpacing='2px'
          bg='#282828'
          color='white'
          _hover={{
            bg: 'black',
          }}
          isLoading={updatingPassword}
          onClick={handleSaveChanges}
        >
          Save changes
        </Button>
      </CardFooter>
    </Card>
  );
};

export default Password;
