.PHONY: web web-ui mobile-web mobile-web-ui android-real appium native-android ios-sim ios-real ios-real-debug allure lint fmt typecheck

web: ; npm run test:web
web-ui: ; npm run test:web:ui
mobile-web: ; npm run test:mobile-web
mobile-web-ui: ; npm run test:mobile-web:ui
android-real: ; npm run test:android:real

appium: ; npm run appium
native-android: ; npm run test:native:android
ios-sim: ; npm run test:native:ios:sim
ios-real: ; npm run test:native:ios:real
ios-real-debug: ; npm run test:native:ios:real:debug

allure:
	npm run allure:merge && npm run allure:serve

lint:
	npm run lint
fmt:
	npm run fmt
typecheck:
	npm run typecheck
