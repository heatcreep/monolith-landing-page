export default function Privacy() {

    return (
        <main className="flex flex-col text-start">
            <h1 className="text-3xl font-bold">Privacy Policy</h1>
            <br />
            <p>
                Effective date: December 29, 2026
            </p>
            <br />
            <p>
                PredCompanion is a free companion app for the game Predecessor, available for iOS and Android. It is made by an independent developer (HeatCreep). It is not affiliated with Omeda Studios.
            </p>
            <br />
            <h3 className="text-xl font-bold">Signing in</h3>
            <p>
                PredCompanion requires a Pred.gg account. You sign in on Pred.gg&apos;s own web page using Discord or Steam. PredCompanion never sees your Discord or Steam password. After you sign in, the app receives a sign-in token and your Pred.gg account ID, account name, and any player profiles you have claimed.
            </p>
            <br />
            <h3 className="text-xl font-bold">What is stored on your device</h3>
            <ul className="list-disc list-inside">
                <li>Your sign-in token</li>
                <li>Your Pred.gg account details and claimed players</li>
                <li>Cached game data, such as heroes and match history</li>
                <li>Your recent searches</li>
                <li>App settings and preferences, such as theme and console</li>
            </ul>
            <p>
                On iOS the sign-in token is kept in the Keychain. On Android, your device&apos;s backup service may include app data in your backups.
            </p>
            <br />
            <h3 className="text-xl font-bold">What is sent off your device</h3>

            <p><strong>Pred.gg.</strong> To show you data, the app sends requests to Pred.gg, including your sign-in token, your searches, and the players, matches and builds you open. Images are also loaded from Pred.gg. Pred.gg receives your IP address as part of these requests and handles this information under its own policies: <a className="text-amber-100 underline" href="https://pred.gg" target="_blank" rel="noopener noreferrer">Pred.gg</a></p>
            <p><strong>Crash reports.</strong> The app uses Firebase Crashlytics, a Google service, to find and fix crashes. A report can include the crash stack trace, device model, operating system version, app version, the time of the crash, and a random identifier for your installation of the app. Related diagnostic information, such as when the app moved to the background, may also be sent. These reports do not include your name or Pred.gg account. Google keeps crash data for 90 days. See <a className="text-amber-100 underline" href="https://firebase.google.com/support/privacy/" target="_blank" rel="noopener noreferrer">Firebase Privacy Policy</a>.
            </p>
            <br />
            <h3 className="text-xl font-bold">What we do not do</h3>
            <ul className="list-disc list-inside">
                <li>No advertising</li>
                <li>No tracking across other apps or websites</li>
                <li>No selling of personal information</li>
                <li>No analytics on how you use the app</li>
            </ul>
            <br />
            <h3 className="text-xl font-bold">Deleting your data</h3>
            <ul className="list-disc list-inside">
                <li><strong>Sign out</strong> in the Profile tab to remove your sign-in token and account details from the app.</li>
                <li><strong>Delete the app</strong> to remove its stored data. On iOS, sign out first, because the Keychain can keep the sign-in token after an app is deleted.</li>
                <li><strong>Your Pred.gg account</strong> belongs to Pred.gg. Contact Pred.gg to delete it.</li>
                <li>To ask about or delete crash data, email us. Because reports are not tied to your name or account, we may not be able to identify yours.</li>
            </ul>
            <br />
            <h3 className="text-xl font-bold">Children</h3>
            <p>
                PredCompanion is not directed at children under 13, and we do not knowingly collect their personal information.
            </p>
            <br />
            <h3 className="text-xl font-bold">Changes</h3>
            <p>
                Changes to this policy will be posted on this page with a new effective date.
            </p>
            <br />
            <h3 className="text-xl font-bold">Contact</h3>
            <p>
                <a className="text-amber-100 underline" href="mailto:heatcreepdev@gmail.com">heatcreepdev@gmail.com</a>
            </p>
        </main>
    )
}