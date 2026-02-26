package org.yonatan;

import org.junit.platform.suite.api.*;

@Suite
@IncludeEngines("cucumber")
@SelectClasspathResource("features")
@ConfigurationParameter(key = "cucumber.plugin", value = "pretty, html:target/cucumber-reports/report.html")
@ConfigurationParameter(key = "cucumber.glue", value = "org.yonatan.steps")
public class RunCucumberTest {
    // JUnit Platform Suite runner — no body needed
}