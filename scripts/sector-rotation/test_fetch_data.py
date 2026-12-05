from datetime import datetime
import unittest

import pandas as pd

from fetch_data import completed_session_rows


class CompletedSessionRowsTest(unittest.TestCase):
    def select(self, dates, snapshot):
        data = pd.DataFrame({"SPY": range(len(dates))}, index=pd.to_datetime(dates))
        rows = completed_session_rows(data, datetime.fromisoformat(snapshot))
        return list(rows.index.strftime("%Y-%m-%d"))

    def test_regular_december_session_before_and_after_close(self):
        dates = ["2026-12-01", "2026-12-02"]
        self.assertEqual(self.select(dates, "2026-12-02T16:59:00+00:00"), dates[:1])
        self.assertEqual(self.select(dates, "2026-12-02T21:00:00+00:00"), dates)

    def test_christmas_eve_is_half_day_and_christmas_is_closed(self):
        dates = ["2026-12-23", "2026-12-24", "2026-12-25"]
        self.assertEqual(self.select(dates, "2026-12-24T17:59:59+00:00"), dates[:1])
        self.assertEqual(self.select(dates, "2026-12-24T18:00:00+00:00"), dates[:2])
        self.assertEqual(self.select(dates, "2026-12-26T02:00:00+00:00"), dates[:2])

    def test_summer_close_uses_daylight_saving_time(self):
        dates = ["2026-07-06", "2026-07-07"]
        self.assertEqual(self.select(dates, "2026-07-07T19:59:59+00:00"), dates[:1])
        self.assertEqual(self.select(dates, "2026-07-07T20:00:00+00:00"), dates)


if __name__ == "__main__":
    unittest.main()
