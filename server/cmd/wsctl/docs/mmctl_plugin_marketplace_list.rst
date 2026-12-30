.. _wsctl_plugin_marketplace_list:

wsctl plugin marketplace list
-----------------------------

List marketplace plugins

Synopsis
~~~~~~~~


Gets all plugins from the marketplace server, merging data from locally installed plugins as well as prepackaged plugins shipped with the server

::

  wsctl plugin marketplace list [flags]

Examples
~~~~~~~~

::

    # You can list all the plugins
    $ wsctl plugin marketplace list --all

    # Pagination options can be used too
    $ wsctl plugin marketplace list --page 2 --per-page 10

    # Filtering will narrow down the search
    $ wsctl plugin marketplace list --filter jit

    # You can only retrieve local plugins
    $ wsctl plugin marketplace list --local-only

Options
~~~~~~~

::

      --all[=true|false]          Fetch all plugins. --page flag will be ignore if provided
      --filter string             Filter plugins by ID, name or description
  -h, --help[=true|false]         help for list
      --local-only[=true|false]   Only retrieve local plugins
      --page int                  Page number to fetch for the list of users
      --per-page int              Number of users to be fetched (default 200)

Options inherited from parent commands
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

::

      --config string                             path to the configuration file (default "$XDG_CONFIG_HOME/wsctl/config")
      --disable-pager[=true|false]                disables paged output
      --insecure-sha1-intermediate[=true|false]   allows to use insecure TLS protocols, such as SHA-1
      --insecure-tls-version[=true|false]         allows to use TLS versions 1.0 and 1.1
      --json[=true|false]                         the output format will be in json format
      --local[=true|false]                        allows communicating with the server through a unix socket
      --quiet[=true|false]                        prevent wsctl to generate output for the commands
      --strict[=true|false]                       will only run commands if the wsctl version matches the server one
      --suppress-warnings[=true|false]            disables printing warning messages

SEE ALSO
~~~~~~~~

* `wsctl plugin marketplace <wsctl_plugin_marketplace.rst>`_ 	 - Management of marketplace plugins

