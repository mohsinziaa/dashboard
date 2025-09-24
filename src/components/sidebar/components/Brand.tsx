// Chakra imports
import { Flex, useColorModeValue } from '@chakra-ui/react';

// Custom components
import { DashboardLogo } from 'components/icons/Icons';
import { HSeparator } from 'components/separator/Separator';

export function SidebarBrand() {
	//   Chakra color mode
	let logoColor = useColorModeValue('navy.700', 'white');

	return (
		<Flex alignItems='center' flexDirection='column'>
			<DashboardLogo h='26px' w='175px' my='16px' color={logoColor} />
			<HSeparator mb='10px' />
		</Flex>
	);
}

export default SidebarBrand;
