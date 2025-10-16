import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { Button, View } from 'react-native';

export default function Layout() {
  return (
    <Tabs>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <TabTrigger name='a' asChild href="/explore/[id]/a">
          <Button title="a" />
        </TabTrigger>
        <TabTrigger name='b' asChild href="/explore/[id]/b">
          <Button title="b" />
        </TabTrigger>
        <TabTrigger name='c' asChild href="/explore/[id]/c">
          <Button title="c" />
        </TabTrigger>
      </View>
      <TabList>
        <TabTrigger name="a" href={{ pathname: '/explore/[id]/a', params: { id: 'a' } }} />
        <TabTrigger name="b" href={{ pathname: '/explore/[id]/b', params: { id: 'b' } }} />
        <TabTrigger name="c" href={{ pathname: '/explore/[id]/c', params: { id: 'c' } }} />
      </TabList>
      <TabSlot />
    </Tabs>
  );
}