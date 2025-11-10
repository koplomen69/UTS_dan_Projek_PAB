// components/ThemeToggle.js
import React from 'react';
import { Pressable } from 'react-native';
import { Box, useColorMode } from '@gluestack-ui/themed';
import { Moon, Sun } from 'lucide-react-native';

const ThemeToggle = () => {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Box style={{ position: 'absolute', top: 50, right: 20, zIndex: 100 }}>
      <Pressable onPress={toggleColorMode}>
        <Box style={{ 
          padding: 10, 
          backgroundColor: colorMode === 'light' ? '#0ea5e9' : '#1e293b',
          borderRadius: 9999,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}>
          {colorMode === 'light' ? (
            <Moon size={20} color="white" />
          ) : (
            <Sun size={20} color="white" />
          )}
        </Box>
      </Pressable>
    </Box>
  );
};

export default ThemeToggle;