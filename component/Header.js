// component/Header.js
import React from 'react';
import { Box, Text, HStack, Pressable, useColorMode } from '@gluestack-ui/themed';
import { Moon, Sun } from 'lucide-react-native';

const Header = ({ title }) => {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Box 
      bg={colorMode === 'light' ? '$backgroundLight0' : '$backgroundDark900'}
      px={20}
      py={16}
      borderBottomWidth={1}
      borderBottomColor={colorMode === 'light' ? '$borderLight200' : '$borderDark700'}
    >
      <HStack alignItems="center" justifyContent="space-between">
        <Text 
          fontSize={20} 
          fontWeight="bold"
          color={colorMode === 'light' ? '$textLight900' : '$textDark50'}
        >
          {title}
        </Text>
        
        <Pressable onPress={toggleColorMode}>
          <Box 
            p={10} 
            bg={colorMode === 'light' ? '$primary500' : '$backgroundDark700'}
            borderRadius={9999}
          >
            {colorMode === 'light' ? (
              <Moon size={20} color="white" />
            ) : (
              <Sun size={20} color="white" />
            )}
          </Box>
        </Pressable>
      </HStack>
    </Box>
  );
};

export default Header;