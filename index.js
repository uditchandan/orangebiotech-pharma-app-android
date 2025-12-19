/**
 * @format
 */
import './src/services/ignoreWarnings';
import {AppRegistry, Platform, LogBox} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import 'react-native-gesture-handler';
import {backgroundHandler} from './src/utils/Notification_helper';
import {Provider} from 'react-redux';
import store from './src/redux/store';

backgroundHandler();
const AppRedux = () => {
  LogBox.ignoreLogs(['Warning: ...']); // Ignore log notification by message
  LogBox.ignoreAllLogs(); //Ignore all log notifications
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
};

AppRegistry.registerComponent(appName, () => AppRedux);
